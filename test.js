 async function testAPI() {
    const response = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({
            name:"Notebook",
            price: 1500,
            category: "Statonery"
        })
    });
    const data = await response.json();
    console.log(data);

    const id = data.product.id;

    const singleResponse = await fetch(`http://localhost:3000/products/${id}`);

    const singleProduct = await singleResponse.text();

    console.log("single product:", singleProduct);

const getResponse = await fetch("http://localhost:3000/products");

const getData = await getResponse.json();

console.log("all products:", getData);

const updateResponse = await fetch(`http://localhost:3000/products/${id}`, {
    method:"PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Updated Notebook",
        price: 2000,
        category: "Books"
    })
});
const updatedData = await updateResponse.json();

console.log("Updated product:", updatedData);

const deleteResponse = await fetch(`http://localhost:3000/products/${id}`, {
    method: "DELETE"
});

const deleteData = await deleteResponse.json();

console.log("Deleted product:", deleteData);

}
testAPI();
