import { describe, it } from "node:test";
import { expect } from "chai";
import { network } from "hardhat";

// fonction pour deployer le contrat avant chaque test
// comme ca chaque test a son propre contrat tout neuf
async function deploySimpleStorage() {
  const { viem } = await network.connect();
  const publicClient = await viem.getPublicClient();
  // le premier wallet = celui qui deploy = owner, le deuxieme c'est un random pour tester
  const [owner, otherAccount] = await viem.getWalletClients();
  const simpleStorage = await viem.deployContract("SimpleStorage");
  return { simpleStorage, owner, otherAccount, publicClient };
}

describe("SimpleStorage", function () {

  // --- tests sur le deploiement ---

  describe("Deploiement", function () {
    it("valeur initiale doit etre 0", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      const value = await simpleStorage.read.retrieve();
      expect(value).to.equal(0n); // 0n = BigInt, c'est comme ca que viem retourne les nombres
    });

    it("compteur de modif doit etre a 0", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      const count = await simpleStorage.read.updateCount();
      expect(count).to.equal(0n);
    });

    it("le owner doit etre celui qui a deploy", async function () {
      const { simpleStorage, owner } = await deploySimpleStorage();
      const contractOwner = await simpleStorage.read.owner();
      expect(contractOwner.toLowerCase()).to.equal(owner.account.address.toLowerCase());
    });
  });

  // --- tests sur le stockage ---

  describe("Stockage", function () {
    it("on store 42 et on retreive 42", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      await simpleStorage.write.store([42n]);
      const value = await simpleStorage.read.retrieve();
      expect(value).to.equal(42n);
    });

    it("si on store 2 fois ca garde la derniere valeur", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      await simpleStorage.write.store([100n]);
      await simpleStorage.write.store([200n]);
      const value = await simpleStorage.read.retrieve();
      expect(value).to.equal(200n);
    });

    it("le compteur s'incremente a chaque store", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      await simpleStorage.write.store([10n]);
      await simpleStorage.write.store([20n]);
      await simpleStorage.write.store([30n]);
      const count = await simpleStorage.read.updateCount();
      expect(count).to.equal(3n); // 3 appels = compteur a 3
    });
  });

  // --- test sur les events ---

  describe("Events", function () {
    it("doit emettre un event quand on store", async function () {
      const { simpleStorage, publicClient } = await deploySimpleStorage();
      const txHash = await simpleStorage.write.store([42n]);
      // on recup le receipt pour voir les logs
      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash });
      expect(receipt.logs.length).to.be.greaterThan(0);
    });
  });

  // --- tests sur le controle d'acces ---

  describe("Controle d'acces", function () {
    it("un random peut pas appeler store", async function () {
      const { simpleStorage, otherAccount } = await deploySimpleStorage();
      try {
        // on essaye d'appeler store avec un autre compte que le owner
        await simpleStorage.write.store([999n], { account: otherAccount.account });
        expect.fail("ca aurait du revert");
      } catch (error) {
        expect(error).to.be.an("error"); // ca revert bien = nickel
      }
    });

    it("le owner peut appeler store sans probleme", async function () {
      const { simpleStorage } = await deploySimpleStorage();
      await simpleStorage.write.store([123n]);
      const value = await simpleStorage.read.retrieve();
      expect(value).to.equal(123n);
    });
  });

  // --- test getState ---

  describe("getState", function () {
    it("retourne bien toutes les infos du contrat", async function () {
      const { simpleStorage, owner } = await deploySimpleStorage();
      await simpleStorage.write.store([777n]);
      const state = await simpleStorage.read.getState();
      expect(state[0]).to.equal(777n);  // la valeur
      expect(state[1]).to.equal(1n);    // le compteur
      expect(state[2].toLowerCase()).to.equal(owner.account.address.toLowerCase()); // le owner
    });
  });
});
