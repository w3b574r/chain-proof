// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

contract ProductRegistry {
    address public immutable manufacturer;

    struct Product {
        string name;
        string batch;
        bool active;
        address registeredBy;
        uint256 registeredAt;
    }

    mapping(string => Product) private products;

    event ProductRegistered(
        string indexed serial,
        string name,
        string batch,
        address indexed registeredBy,
        uint256 registeredAt
    );

    event ProductStatusChanged(
        string indexed serial,
        bool active,
        address indexed changedBy,
        uint256 changedAt
    );

    modifier onlyManufacturer() {
        require(msg.sender == manufacturer, "Only manufacturer");
        _;
    }

    constructor() {
        manufacturer = msg.sender;
    }

    function registerProduct(
        string memory serial,
        string memory name,
        string memory batch
    ) external onlyManufacturer {
        require(bytes(serial).length > 0, "Serial required");
        require(bytes(name).length > 0, "Name required");
        require(products[serial].registeredAt == 0, "Serial already exists");

        products[serial] = Product({
            name: name,
            batch: batch,
            active: true,
            registeredBy: msg.sender,
            registeredAt: block.timestamp
        });

        emit ProductRegistered(serial, name, batch, msg.sender, block.timestamp);
    }

    function verifyProduct(
        string memory serial
    )
        external
        view
        returns (
            bool exists,
            string memory name,
            string memory batch,
            bool active,
            address registeredBy,
            uint256 registeredAt
        )
    {
        Product storage p = products[serial];
        if (p.registeredAt == 0) {
            return (false, "", "", false, address(0), 0);
        }

        return (true, p.name, p.batch, p.active, p.registeredBy, p.registeredAt);
    }

    function setProductActive(
        string memory serial,
        bool active
    ) external onlyManufacturer {
        require(products[serial].registeredAt != 0, "Serial not found");

        products[serial].active = active;

        emit ProductStatusChanged(serial, active, msg.sender, block.timestamp);
    }
}