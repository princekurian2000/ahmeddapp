// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
contract ERC20{
    string public name;
    string public symbol;
    uint8 public decimals=18;
    uint256 public totalSupply;
    mapping(address=>uint256)public balanceOf;
    mapping(address=>mapping(address=>uint256))public allowance;
    event Transfer(address  a,address b,uint256 v);
       
   constructor(string memory _name,string memory _symbol,uint256 _totalSupply){
    name=_name;
    symbol=_symbol;
    totalSupply=_totalSupply* 10**18;
    balanceOf[msg.sender]=totalSupply;
   }
    function transfer(address _to,uint256 _amount) public{
        require(_amount>0,"zero amount");
        require(balanceOf[msg.sender]>_amount,"Insufficient balance");
        balanceOf[msg.sender]-=_amount;
        balanceOf[_to]+=_amount;
        emit Transfer(msg.sender,_to,_amount);
    }

    function approve(address _spender, uint256 _value) public{
        allowance[msg.sender][_spender]=_value;
    }
    function transferFrom(address _from, address _to, uint256 _value) public{
        
        require(balanceOf[_from]>=_value);
        require(balanceOf[_to]+_value>=balanceOf[_to]);
        require(allowance[_from][msg.sender]>=_value);
        allowance[_from][msg.sender]-=_value;
        balanceOf[_from]-=_value;
        balanceOf[_to]+=_value;
    }
}