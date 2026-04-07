// script pour deployer le contrat en local
import { network } from "hardhat";

async function main() {
  console.log("deploiement de SimpleStorage...");

  const { viem } = await network.connect();
  const [deployer] = await viem.getWalletClients();
  console.log("deployer:", deployer.account.address);

  // on deploy le contrat
  const simpleStorage = await viem.deployContract("SimpleStorage");
  console.log("contrat deployer a:", simpleStorage.address);

  // on verifie que ca marche
  const val = await simpleStorage.read.retrieve();
  console.log("valeur initiale:", val.toString());
  console.log("done!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
