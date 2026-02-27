import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Float "mo:core/Float";



actor {
  type PickleSales = {
    id : Nat;
    date : Time.Time;
    productName : Text;
    quantity : Nat;
    price : Nat;
    buyer : Text;
  };

  type Investment = {
    id : Nat;
    date : Time.Time;
    amountInvested : Nat;
    returnProfit : Nat;
    notes : Text;
  };

  type Product = {
    id : Nat;
    name : Text;
    price : Float;
  };

  type Order = {
    id : Nat;
    productId : Nat;
    productName : Text;
    quantity : Nat;
    priceAtOrder : Float;
    total : Float;
    createdAt : Int;
  };

  module PickleSales {
    public func compare(a : PickleSales, b : PickleSales) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module Investment {
    public func compare(a : Investment, b : Investment) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let pickleSales = Map.empty<Nat, PickleSales>();
  let investments = Map.empty<Nat, Investment>();
  let products = Map.empty<Nat, Product>();
  let orders = Map.empty<Nat, Order>();

  var nextPickleSalesId = 0;
  var nextInvestmentId = 0;
  var nextProductId = 0;
  var nextOrderId = 0;

  // Pickle Sales CRUD operations
  public shared ({ caller }) func createPickleSale(date : Time.Time, productName : Text, quantity : Nat, price : Nat, buyer : Text) : async PickleSales {
    let id = nextPickleSalesId;
    let sale : PickleSales = {
      id;
      date;
      productName;
      quantity;
      price;
      buyer;
    };
    pickleSales.add(id, sale);
    nextPickleSalesId += 1;
    sale;
  };

  public query ({ caller }) func getPickleSale(id : Nat) : async PickleSales {
    switch (pickleSales.get(id)) {
      case (null) { Runtime.trap("Pickle sale entry with given ID does not exist.") };
      case (?sale) { sale };
    };
  };

  public query ({ caller }) func getAllPickleSales() : async [PickleSales] {
    pickleSales.values().toArray().sort();
  };

  public shared ({ caller }) func updatePickleSale(id : Nat, date : Time.Time, productName : Text, quantity : Nat, price : Nat, buyer : Text) : async () {
    switch (pickleSales.get(id)) {
      case (null) { Runtime.trap("Pickle sale entry with given ID does not exist.") };
      case (_) {
        let updatedSale : PickleSales = {
          id;
          date;
          productName;
          quantity;
          price;
          buyer;
        };
        pickleSales.add(id, updatedSale);
      };
    };
  };

  public shared ({ caller }) func deletePickleSale(id : Nat) : async () {
    switch (pickleSales.get(id)) {
      case (null) { Runtime.trap("Pickle sale entry with given ID does not exist.") };
      case (_) {
        pickleSales.remove(id);
      };
    };
  };

  // Investments CRUD operations
  public shared ({ caller }) func createInvestment(date : Time.Time, amountInvested : Nat, returnProfit : Nat, notes : Text) : async Investment {
    let id = nextInvestmentId;
    let investment : Investment = {
      id;
      date;
      amountInvested;
      returnProfit;
      notes;
    };
    investments.add(id, investment);
    nextInvestmentId += 1;
    investment;
  };

  public query ({ caller }) func getInvestment(id : Nat) : async Investment {
    switch (investments.get(id)) {
      case (null) { Runtime.trap("There is no investment entry with the given ID.") };
      case (?investment) { investment };
    };
  };

  public query ({ caller }) func getAllInvestments() : async [Investment] {
    investments.values().toArray().sort();
  };

  public shared ({ caller }) func updateInvestment(id : Nat, date : Time.Time, amountInvested : Nat, returnProfit : Nat, notes : Text) : async () {
    switch (investments.get(id)) {
      case (null) { Runtime.trap("There is no investment entry with the given ID.") };
      case (_) {
        let updatedInvestment : Investment = {
          id;
          date;
          amountInvested;
          returnProfit;
          notes;
        };
        investments.add(id, updatedInvestment);
      };
    };
  };

  public shared ({ caller }) func deleteInvestment(id : Nat) : async () {
    switch (investments.get(id)) {
      case (null) { Runtime.trap("There is no investment entry with the given ID.") };
      case (_) {
        investments.remove(id);
      };
    };
  };

  // Products CRUD operations
  public shared ({ caller }) func createProduct(name : Text, price : Float) : async Product {
    let id = nextProductId;
    let product : Product = {
      id;
      name;
      price;
    };
    products.add(id, product);
    nextProductId += 1;
    product;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product with given ID does not exist.") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public shared ({ caller }) func updateProduct(id : Nat, name : Text, price : Float) : async () {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product with given ID does not exist.") };
      case (_) {
        let updatedProduct : Product = {
          id;
          name;
          price;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async () {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product with given ID does not exist.") };
      case (_) {
        products.remove(id);
      };
    };
  };

  // Orders CRUD operations
  public shared ({ caller }) func createOrder(productId : Nat, productName : Text, quantity : Nat, priceAtOrder : Float, total : Float, createdAt : Int) : async Order {
    let id = nextOrderId;
    let order : Order = {
      id;
      productId;
      productName;
      quantity;
      priceAtOrder;
      total;
      createdAt;
    };
    orders.add(id, order);
    nextOrderId += 1;
    order;
  };

  public query ({ caller }) func getOrder(id : Nat) : async Order {
    switch (orders.get(id)) {
      case (null) { Runtime.trap("Order with given ID does not exist.") };
      case (?order) { order };
    };
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.values().toArray();
  };

  public shared ({ caller }) func updateOrder(id : Nat, productId : Nat, productName : Text, quantity : Nat, priceAtOrder : Float, total : Float, createdAt : Int) : async () {
    switch (orders.get(id)) {
      case (null) { Runtime.trap("Order with given ID does not exist.") };
      case (_) {
        let updatedOrder : Order = {
          id;
          productId;
          productName;
          quantity;
          priceAtOrder;
          total;
          createdAt;
        };
        orders.add(id, updatedOrder);
      };
    };
  };

  public shared ({ caller }) func deleteOrder(id : Nat) : async () {
    switch (orders.get(id)) {
      case (null) { Runtime.trap("Order with given ID does not exist.") };
      case (_) {
        orders.remove(id);
      };
    };
  };

  public query ({ caller }) func calculateTotalPickleSalesRevenue() : async Nat {
    var totalRevenue = 0;
    let allSales = pickleSales.values().toArray();
    for (i in Nat.range(0, allSales.size())) {
      totalRevenue += allSales[i].price * allSales[i].quantity;
    };
    totalRevenue;
  };

  public query ({ caller }) func calculateTotalInvested() : async Nat {
    var totalInvested = 0;
    let allInvestments = investments.values().toArray();
    for (i in Nat.range(0, allInvestments.size())) {
      totalInvested += allInvestments[i].amountInvested;
    };
    totalInvested;
  };

  public query ({ caller }) func calculateTotalReturns() : async Nat {
    var totalReturns = 0;
    let allInvestments = investments.values().toArray();
    for (i in Nat.range(0, allInvestments.size())) {
      totalReturns += allInvestments[i].returnProfit;
    };
    totalReturns;
  };
};
