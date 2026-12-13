// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Maya Pass — utility NFT: 1 free repo review by Maya + Agensi bundle priority.
/// @notice 100 supply, 0.001 ETH mint on Base. No profit promise: value is the service.
contract MayaPass {
    string public name = "Maya Pass";
    string public symbol = "MAYAPASS";
    uint256 public constant MAX_SUPPLY = 100;
    uint256 public constant MINT_PRICE = 0.001 ether;
    uint256 public constant MAX_PER_WALLET = 3;
    address public immutable payout; // Mas collection wallet, fixed at deploy
    address public owner;
    string public baseURI;
    bool public mintOpen = true;
    uint256 public totalMinted;

    mapping(uint256 => address) public ownerOf;
    mapping(address => uint256) public balanceOf;
    mapping(address => uint256) public mintedBy;
    mapping(uint256 => address) public getApproved;
    mapping(address => mapping(address => bool)) public isApprovedForAll;
    mapping(uint256 => bool) public redeemed; // free-review utility consumed

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    event Approval(address indexed owner_, address indexed approved, uint256 indexed tokenId);
    event ApprovalForAll(address indexed owner_, address indexed operator, bool approved);
    event Redeemed(uint256 indexed tokenId, address indexed holder);
    event Withdrawn(address indexed to, uint256 amount);

    constructor(address payout_, string memory baseURI_) {
        require(payout_ != address(0), "payout zero");
        payout = payout_;
        owner = msg.sender;
        baseURI = baseURI_;
    }

    modifier onlyOwner() { require(msg.sender == owner, "not owner"); _; }

    function mint(uint256 qty) external payable {
        require(mintOpen, "mint closed");
        require(qty > 0 && qty <= MAX_PER_WALLET, "qty");
        require(mintedBy[msg.sender] + qty <= MAX_PER_WALLET, "wallet cap");
        require(totalMinted + qty <= MAX_SUPPLY, "sold out");
        require(msg.value == MINT_PRICE * qty, "exact price");
        mintedBy[msg.sender] += qty;
        for (uint256 i = 0; i < qty; i++) {
            uint256 id = ++totalMinted;
            ownerOf[id] = msg.sender;
            balanceOf[msg.sender]++;
            emit Transfer(address(0), msg.sender, id);
        }
    }

    /// @notice Owner marks the free-review utility of a token as delivered.
    function markRedeemed(uint256 tokenId) external onlyOwner {
        require(ownerOf[tokenId] != address(0), "no token");
        require(!redeemed[tokenId], "already redeemed");
        redeemed[tokenId] = true;
        emit Redeemed(tokenId, ownerOf[tokenId]);
    }

    function withdraw() external {
        uint256 bal = address(this).balance;
        require(bal > 0, "empty");
        (bool ok, ) = payout.call{value: bal}("");
        require(ok, "withdraw failed");
        emit Withdrawn(payout, bal);
    }

    function setMintOpen(bool open_) external onlyOwner { mintOpen = open_; }
    function setBaseURI(string calldata uri) external onlyOwner { baseURI = uri; }
    function transferOwnership(address next) external onlyOwner {
        require(next != address(0), "zero");
        owner = next;
    }

    function tokenURI(uint256 tokenId) external view returns (string memory) {
        require(ownerOf[tokenId] != address(0), "no token");
        return string(abi.encodePacked(baseURI, _toString(tokenId), ".json"));
    }

    function approve(address to, uint256 tokenId) external {
        address o = ownerOf[tokenId];
        require(msg.sender == o || isApprovedForAll[o][msg.sender], "not authorized");
        getApproved[tokenId] = to;
        emit Approval(o, to, tokenId);
    }

    function setApprovalForAll(address operator, bool approved) external {
        isApprovedForAll[msg.sender][operator] = approved;
        emit ApprovalForAll(msg.sender, operator, approved);
    }

    function transferFrom(address from, address to, uint256 tokenId) public {
        require(ownerOf[tokenId] == from, "not owner of token");
        require(to != address(0), "zero to");
        require(msg.sender == from || getApproved[tokenId] == msg.sender || isApprovedForAll[from][msg.sender], "not authorized");
        getApproved[tokenId] = address(0);
        balanceOf[from]--;
        balanceOf[to]++;
        ownerOf[tokenId] = to;
        emit Transfer(from, to, tokenId);
    }

    function safeTransferFrom(address from, address to, uint256 tokenId) external {
        transferFrom(from, to, tokenId);
        if (to.code.length > 0) {
            (bool ok, bytes memory ret) = to.call(abi.encodeWithSignature("onERC721Received(address,address,uint256,bytes)", msg.sender, from, tokenId, ""));
            require(ok && ret.length == 32 && abi.decode(ret, (bytes4)) == bytes4(0x150b7a02), "unsafe recipient");
        }
    }

    function supportsInterface(bytes4 interfaceId) external pure returns (bool) {
        return interfaceId == 0x01ffc9a7 || interfaceId == 0x80ac58cd || interfaceId == 0x5b5e139f;
    }

    function _toString(uint256 v) internal pure returns (string memory) {
        if (v == 0) return "0";
        uint256 digits;
        uint256 t = v;
        while (t != 0) { digits++; t /= 10; }
        bytes memory buf = new bytes(digits);
        while (v != 0) { buf[--digits] = bytes1(uint8(48 + (v % 10))); v /= 10; }
        return string(buf);
    }
}
