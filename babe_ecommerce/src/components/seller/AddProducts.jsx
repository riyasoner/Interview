import React from "react";
import { Formik, Field, Form, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endpoints";
import { toast } from "react-toastify";

const initialValues = {
  title: "",
  description: "",
  categoryId: "",
  brand: "",
  price: "",
  discountPercent: "",
  sku: "",
  features: [""],
  specifications: [{ key: "", value: "" }],
  warranty: "",
  returnPolicy: "",
  shippingInfo: "",
  addedBy: "",
  sellerId: "",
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
  categoryId: Yup.string().required("Category ID is required"),
  brand: Yup.string().required("Brand is required"),
  price: Yup.number().required("Price is required"),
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
  addedBy: Yup.string().required("AddedBy is required"),
  sellerId: Yup.string().required("SellerId is required"),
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

const AddProduct = () => {
  const { post } = useApi();

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await post(endpoints.createProduct, values);
      toast.success(response.message || "Product added successfully");
      resetForm();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ values }) => (
          <Form>
            <div className="grid grid-cols-2 gap-4">
              {/* Basic Fields */}
              {["title", "description", "categoryId", "brand", "price", "discountPercent", "sku", "warranty", "returnPolicy", "shippingInfo", "addedBy", "sellerId"].map((field) => (
                <div key={field}>
                  <label className="block mb-1 capitalize">{field}</label>
                  <Field name={field} className="w-full border px-3 py-2 rounded" />
                  <ErrorMessage name={field} component="div" className="text-red-500 text-sm" />
                </div>
              ))}

              {/* Features Array */}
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
                      <button type="button" onClick={() => push("")} className="mt-2 text-blue-600">
                        + Add Feature
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>

              {/* Dynamic Specifications */}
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
                        <div key={index} className="border p-4 rounded space-y-2">
                          {["variantName", "color", "size", "storage", "sku", "price", "discountPercent", "stock"].map((field) => (
                            <div key={field}>
                              <label className="block mb-1 capitalize">{field}</label>
                              <Field name={`variants.${index}.${field}`} className="w-full border px-3 py-2 rounded" />
                              <ErrorMessage name={`variants.${index}.${field}`} component="div" className="text-red-500 text-sm" />
                            </div>
                          ))}
                          <button type="button" onClick={() => remove(index)} className="text-red-600 mt-2">❌ Remove Variant</button>
                        </div>
                      ))}
                      <button type="button" onClick={() => push({ variantName: "", color: "", size: "", storage: "", sku: "", price: "", discountPercent: "", stock: "" })} className="text-blue-600">
                        + Add Variant
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>
            </div>

            <button type="submit" className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-gray-900">
              Submit Product
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddProduct;
