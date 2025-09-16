import React, { useState } from "react";
import "./Add.css";
import axios from "axios";
import { toast } from "react-toastify";

const Add = () => {
    const url = "http://localhost:4000";
    const [image, setImage] = useState(null);
    const [data, setData] = useState({
        name: "",
        Description: "",
        price: "",
        category: "VEGETABLE", // Fix: Use lowercase to match dropdown values
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({ ...prevData, [name]: value }));
    };

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("Description", data.Description);
        formData.append("price", data.price);
        formData.append("category", data.category);
        formData.append("image", image);

        try {
            const response = await axios.post(`${url}/api/food/add`, formData);
            if (response.data.success) {
                setData({
                    name: "",
                    Description: "",
                    price: "",
                    category: "VEGETABLE",
                });
                setImage(null);
                toast.success(response.data.message)
            }
        } catch (error) {
            toast.error(response.data.message)
        }
    };

    return (
        <div className="add">
            <form className="flex-col" onSubmit={onSubmitHandler}>
                <div className="add-images-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                            {image && <img src={URL.createObjectURL(image)} alt="Product" width="200" />}
                        </div>
                    </label>
                </div>
                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input
                        onChange={onChangeHandler}
                        value={data.name}
                        type="text"
                        name="name"
                        placeholder="Type here"
                        required
                    />
                </div>
                <div className="Product-Description flex-col">
                    <p>Product Description</p>
                    <textarea
                        onChange={onChangeHandler}
                        value={data.Description}
                        name="Description"
                        rows="6"
                        placeholder="Write content"
                        required
                    ></textarea>
                </div>
                <div className="add-category-price flex-col">
                    <div className="add-category flex-col">
                        <p>Product category</p>
                        <select onChange={onChangeHandler} name="category" value={data.category}>
                            <option value="VEGETABLE">VEGETABLE</option>
                            <option value="FRUITS">FRUITS</option>
                            <option value="NUTS">NUTS</option>
                            <option value="DAIRY PRODUCT">DAIRY PRODUCT</option>
                            <option value="SNACKS">SNACKS</option>
                            <option value="RICE PRODUCT">RICE PRODUCT</option>
                            <option value="TOYS">TOYS</option>
                            <option value="HOME APPLIANCE">HOME APPLIANCE</option>
                        </select>
                    </div>
                    <div className="add-price flex-col">
                        <p>Product Price</p>
                        <input
                            onChange={onChangeHandler}
                            value={data.price}
                            type="number"
                            name="price"
                            placeholder="₹50"
                            required
                        />
                    </div>
                </div>
                <button type="submit" className="but">
                    ADD
                </button>
            </form>
        </div>
    );
};

export default Add;
