import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageHint : Text;
  };

  type Actor = {
    products : Map.Map<Nat, Product>;
    nextProductId : Nat;
  };

  public func run(_ : {}) : Actor {
    let sampleProducts : [Product] = [
      {
        id = 0;
        name = "Artistic Mug";
        description = "A beautifully designed mug for creative minds.";
        price = 1500;
        category = "Home Decor";
        imageHint = "mug_image";
      },
      {
        id = 1;
        name = "Retro Poster";
        description = "A vintage poster to add a touch of nostalgia.";
        price = 800;
        category = "Wall Art";
        imageHint = "poster_image";
      },
      {
        id = 2;
        name = "Minimalist Notebook";
        description = "A sleek notebook for your thoughts and ideas.";
        price = 1200;
        category = "Stationery";
        imageHint = "notebook_image";
      },
    ];

    let products = Map.empty<Nat, Product>();
    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };

    {
      products;
      nextProductId = products.size();
    };
  };
};

