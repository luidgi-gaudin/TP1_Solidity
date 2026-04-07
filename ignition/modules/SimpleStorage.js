// module ignition pour deployer SimpleStorage
// ignition c'est le systeme de deploiement de hardhat (plus propre qu'un script)
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SimpleStorageModule = buildModule("SimpleStorageModule", (m) => {
  // on declare le contrat a deployer, pas d'arguments dans le constructor donc []
  const simpleStorage = m.contract("SimpleStorage", []);
  return { simpleStorage };
});

export default SimpleStorageModule;
