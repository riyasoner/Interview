import React, { useEffect, useState } from "react";
import { Formik, Field, Form, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const AddProduct = () => {
    const { post, get } = useApi();
    const userId = localStorage.getItem("userId");
    const userType = localStorage.getItem("userType")
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await get(endpoints.getAllCategories);
                setCategories(response.data || []);
            } catch (error) {
                console.log(error.message || "Error fetching categories");
            }
        };
        fetchCategories();
    }, []);

    const initialValues = {
        title: "",
        description: "",
        categoryId: "",
        brand: "",
        price: "",
        discountPercent: "",
        sku: "",
        stock: "",
        features: [""],
        specifications: [{ key: "", value: "" }],
        warranty: "",
        returnPolicy: "",
        shippingInfo: "",
        productImages: [],
        variantImages: [],
        variants: [
            {
                variantName: "",
                color: "",
                size: "",
                storage: "",
                sku: "",
                price: "",
                discountPercent: "",
                stock: "",
            },
        ],
    };

    const validationSchema = Yup.object({
        title: Yup.string().required("Title is required"),
        description: Yup.string().required("Description is required"),
        categoryId: Yup.string().required("Category is required"),
        brand: Yup.string().required("Brand is required"),
        price: Yup.number().required("Price is required"),
        stock: Yup.number().required("Stock is required"),
        discountPercent: Yup.number().required("Discount is required"),
        sku: Yup.string().required("SKU is required"),
        features: Yup.array().of(Yup.string().required("Feature is required")),
        specifications: Yup.array().of(
            Yup.object({
                key: Yup.string().required("Key is required"),
                value: Yup.string().required("Value is required"),
            })
        ),
        warranty: Yup.string(),
        returnPolicy: Yup.string(),
        shippingInfo: Yup.string(),
        variants: Yup.array().of(
            Yup.object({
                variantName: Yup.string().required("Variant name is required"),
                color: Yup.string(),
                size: Yup.string(),
                storage: Yup.string(),
                sku: Yup.string().required("SKU is required"),
                price: Yup.number().required("Price is required"),
                discountPercent: Yup.number().required("Discount is required"),
                stock: Yup.number().required("Stock is required"),
            })
        ),
    });

    const handleSubmit = async (values, { resetForm }) => {
        try {
            const formData = new FormData();

            // Append normal fields
            Object.keys(values).forEach((key) => {
                if (
                    key !== "productImages" &&
                    key !== "variantImages" &&
                    key !== "variants" &&
                    key !== "features" &&
                    key !== "specifications"
                ) {
                    formData.append(key, values[key]);
                }
            });

            // Images
            values.productImages.forEach((file) => {
                formData.append("productImages", file);
            });
            values.variantImages.forEach((imageGroup, index) => {
                if (Array.isArray(imageGroup)) {
                    imageGroup.forEach((file) => {
                        formData.append(`variantImages[${index}]`, file);
                    });
                }
            });


            // Convert specifications array to object
            const specificationsObject = {};
            values.specifications.forEach((item) => {
                if (item.key && item.value) {
                    specificationsObject[item.key] = item.value;
                }
            });

            // Append JSON fields
            formData.append("features", JSON.stringify(values.features));
            formData.append("specifications", JSON.stringify(specificationsObject));
            formData.append("variants", JSON.stringify(values.variants));
            formData.append("addedBy", userType);
            formData.append("sellerId", userId)

            const response = await post(endpoints.addProduct, formData);
            toast.success(response.message || "Product added successfully");
            resetForm();
            setTimeout(() => {
                navigate(-1)

            }, 1500)
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    };

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white rounded shadow mt-10">
                  <div className="flex justify-end mb-4">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2
                           px-4 py-2 rounded
                           bg-gray-200 text-gray-700
                           hover:bg-gray-300 active:bg-gray-400
                           transition-colors"
              >
                <FaArrowLeft size={14} />
                Back
              </button>
            </div>
            <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {({ values, setFieldValue }) => (
                    <Form encType="multipart/form-data">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Common fields */}
                            {["title", "description", "brand", "price", "stock", "discountPercent", "sku", "warranty", "returnPolicy", "shippingInfo"].map((field) => (
                                <div key={field}>
                                    <label className="block mb-1 capitalize">{field}</label>
                                    <Field name={field} className="w-full border px-3 py-2 rounded" />
                                    <ErrorMessage name={field} component="div" className="text-red-500 text-sm" />
                                </div>
                            ))}

                            {/* Category dropdown */}
                            <div>
                                <label className="block mb-1">Category</label>
                                <Field as="select" name="categoryId" className="w-full border px-3 py-2 rounded">
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </Field>
                                <ErrorMessage name="categoryId" component="div" className="text-red-500 text-sm" />
                            </div>

                            {/* Product Images */}
                            <div>
                                <label className="block mb-1">Product Images</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const updated = [...values.productImages, file];
                                            setFieldValue("productImages", updated);
                                        }
                                        e.target.value = null; // Allow same file re-selection
                                    }}
                                    className="w-full"
                                />

                                {values.productImages.length > 0 && (
                                    <ul className="mt-2 text-sm text-gray-700 list-disc ml-4">
                                        {values.productImages.map((img, index) => (
                                            <li key={index} className="flex justify-between items-center">
                                                {img.name}
                                                <button
                                                    type="button"
                                                    className="ml-2 text-red-600 text-xs"
                                                    onClick={() => {
                                                        const updated = values.productImages.filter((_, i) => i !== index);
                                                        setFieldValue("productImages", updated);
                                                    }}
                                                >
                                                    ❌
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>


                            {/* Variant Images */}
                            {/* <div>
                                <label className="block mb-1">Variant Images</label>
                                <input
                                    type="file"
                                    multiple
                                    onChange={(e) => {
                                        const files = Array.from(e.target.files);
                                        const updatedVariantImages = [...values.variantImages];
                                        updatedVariantImages[index] = files;
                                        setFieldValue("variantImages", updatedVariantImages);
                                    }}
                                    className="w-full mt-2"
                                />
                            </div> */}

                            {/* Features */}
                            <div className="col-span-2">
                                <h3 className="font-semibold mb-2">Features</h3>
                                <FieldArray name="features">
                                    {({ push, remove }) => (
                                        <div className="space-y-2">
                                            {values.features.map((_, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <Field name={`features.${index}`} className="flex-1 border px-3 py-2 rounded" />
                                                    <button type="button" onClick={() => remove(index)} className="bg-red-500 text-white px-2 rounded">
                                                        ❌
                                                    </button>
                                                </div>
                                            ))}
                                            <button type="button" onClick={() => push("")} className="text-blue-600">
                                                + Add Feature
                                            </button>
                                        </div>
                                    )}
                                </FieldArray>
                            </div>

                            {/* Specifications */}
                            <div className="col-span-2">
                                <h3 className="font-semibold mb-2">Specifications</h3>
                                <FieldArray name="specifications">
                                    {({ push, remove }) => (
                                        <div className="space-y-3">
                                            {values.specifications.map((spec, index) => (
                                                <div key={index} className="flex gap-2 items-center">
                                                    <Field name={`specifications.${index}.key`} placeholder="Key" className="flex-1 border px-3 py-2 rounded" />
                                                    <Field name={`specifications.${index}.value`} placeholder="Value" className="flex-1 border px-3 py-2 rounded" />
                                                    <button type="button" onClick={() => remove(index)} className="bg-red-500 text-white px-2 rounded">
                                                        ❌
                                                    </button>
                                                </div>
                                            ))}
                                            <button type="button" onClick={() => push({ key: "", value: "" })} className="text-blue-600">
                                                + Add Specification
                                            </button>
                                        </div>
                                    )}
                                </FieldArray>
                            </div>

                            {/* Variants */}
                            <div className="col-span-2">
                                <h3 className="font-semibold mb-2">Variants</h3>
                                <FieldArray name="variants">
                                    {({ push, remove }) => (
                                        <div className="space-y-4">
                                            {values.variants.map((_, index) => (
                                                <div key={index} className="border p-4 rounded bg-gray-50">
                                                    {/* Variant fields */}
                                                    {["variantName", "color", "size", "storage", "sku", "price", "discountPercent", "stock"].map((field) => (
                                                        <div key={field}>
                                                            <label className="block mb-1 capitalize">{field}</label>
                                                            <Field name={`variants.${index}.${field}`} className="w-full border px-3 py-2 rounded" />
                                                            <ErrorMessage name={`variants.${index}.${field}`} component="div" className="text-red-500 text-sm" />
                                                        </div>
                                                    ))}

                                                    {/* ✅ Variant Images Upload with Correct Index */}
                                                    <div className="mt-2">
                                                        <label className="block mb-1">Variant Images</label>
                                                        <input
                                                            type="file"
                                                            multiple
                                                            // onChange={(e) => {
                                                            //     const files = Array.from(e.target.files);
                                                            //     const updated = [...values.variantImages];
                                                            //     updated[index] = files;
                                                            //     setFieldValue("variantImages", updated);
                                                            // }}
                                                            onChange={(e) => {
                                                                const file = e.target.files[0];
                                                                if (file) {
                                                                    const updated = [...values.variantImages];
                                                                    const existing = updated[index] || []
                                                                    updated[index] = [...existing, file];
                                                                    setFieldValue("variantImages", updated)
                                                                }
                                                                e.target.value = null
                                                            }}

                                                            className="w-full"
                                                        />
                                                        {values.variantImages[index]?.length > 0 && (
                                                            <ul className="text-sm text-gray-700 list-disc ml-4">
                                                                {values.variantImages[index].map((img, i) => (
                                                                    <li key={i}>{img.name}
                                                                        <button
                                                                            type="button"
                                                                            className="ml-2 text-red-600 text-xs"
                                                                            onClick={()=>{
                                                                                const updated=values.variantImages.filter((_,i)=>i !==index)
                                                                                setFieldValue("variantImages",updated)
                                                                            }}>
                                                                            ❌
                                                                        </button></li>

                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>

                                                    <button type="button" onClick={() => remove(index)} className="text-red-600 mt-2">
                                                        ❌ Remove Variant
                                                    </button>
                                                </div>
                                            ))}

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const base = values.variants[0];
                                                    push({
                                                        variantName: "",
                                                        color: "",
                                                        size: "",
                                                        storage: "",
                                                        sku: "",
                                                        price: base?.price || "",
                                                        discountPercent: base?.discountPercent || "",
                                                        stock: base?.stock || "",
                                                    });
                                                }}
                                                className="text-blue-600"
                                            >
                                                + Add Variant
                                            </button>
                                        </div>
                                    )}
                                </FieldArray>

                            </div>
                        </div>

                        <button type="submit" className="mt-6 button text-white px-6 py-2 rounded hover:bg-gray-900">
                            Submit Product
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default AddProduct;
