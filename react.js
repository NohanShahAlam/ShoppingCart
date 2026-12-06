import React from 'react';
import ProductList from './ProductList';
import './style.css';

class ShoppingCart extends React.Component{
  constructor(props){
    super(props);
    this.state = {
      selectedProducts: []
    };
    this.IncreaseProducts = this.IncreaseProducts.bind(this);
    this.DecreaseProducts = this.DecreaseProducts.bind(this);
  }
  IncreaseProducts(product){
    let products = [...this.state.selectedProducts];
    let found = false;
    for (let i = 0; i < products.length; i++){
      if(products[i].productName == product.productName){
        found = true;
        products[i].quantity++;
        break;
      }
    }
    if (!found){
      products.push({...product, quantity: 1});
    }
    this.setState({selectedProducts: products});
  }
  DecreaseProducts(product){
    let products = [...this.state.selectedProducts];
    for (let i = 0; i < products.length; i++){
      if(products[i].productName == product.productName){
        products[i].quantity--;
        if (products[i].quantity == 0){
          products.splice(i, 1);
        }
        break;
      }
    }
    this.setState({selectedProducts: products});
  }
  render(){
    return(
      <div>
        <ProductList id="available-products" products={this.props.availableProducts} buttonClass="plus" onClick={this.IncreaseProducts}></ProductList>
        <ProductList id="selected-products" products={this.state.selectedProducts} buttonClass="minus" onClick={this.DecreaseProducts}></ProductList>
      </div>
    )
  }
}
export default ShoppingCart;
