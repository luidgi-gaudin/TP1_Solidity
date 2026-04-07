// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// contrat SimpleStorage - tp1 blockchain
contract SimpleStorage {

    // ladresse de celui qui a deployer le contrat
    address public owner;

    // la valeur qu'on stock sur la blockchain (private = pas accessible depuis un autre contrat)
    uint256 private storedValue;

    // combien de fois on a modifier la valeur
    uint256 public updateCount;

    // evenement emis quand on change la valeur (pour que le front puisse ecouter)
    event ValueUpdated(
        uint256 indexed oldValue,
        uint256 newValue,
        address indexed updatedBy
    );

    // erreur custom si c'est pas le owner qui appel (moins cher en gas que require)
    error NotOwner(address caller, address owner);

    // modifier = genre un check avant d'executer la fonction
    // si c'est pas le owner ca revert
    modifier onlyOwner() {
        if (msg.sender != owner) {
            revert NotOwner(msg.sender, owner);
        }
        _; // ca veut dire "execute la fonction apres le check"
    }

    // constructor = appeler une seule fois quand on deploy
    constructor() {
        owner = msg.sender; // celui qui deploy devient le owner
        storedValue = 0;
        updateCount = 0;
    }

    // fonction pour changer la valeur (que le owner peut faire)
    function store(uint256 newValue) external onlyOwner {
        uint256 oldValue = storedValue;
        storedValue = newValue;
        updateCount += 1;
        emit ValueUpdated(oldValue, newValue, msg.sender); // on emet l'event
    }

    // fonction pour lire la valeur (view = gratuit, pas de gas)
    function retrieve() external view returns (uint256) {
        return storedValue;
    }

    // retourne tout l'etat du contrat d'un coup
    function getState() external view returns (
        uint256 _value,
        uint256 _updateCount,
        address _owner
    ) {
        return (storedValue, updateCount, owner);
    }
}
