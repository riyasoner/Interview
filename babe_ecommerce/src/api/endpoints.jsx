import React from "react"
const endpoints={
    registration:"/ecommerce/registration",
    login:"/ecommerce/login",
    forgetPassword:"/ecommerce/forgetPassword",
    resetPassword:"/ecommerce/resetPassword",
   
    createCategory:"/ecommerce/createCategory",
    getAllCategories:"/ecommerce/getAllCategories",
    deleteCategory:"/ecommerce/deleteCategory",
    updateCategory:"/ecommerce/updateCategory",

     createSellerProfile:"/ecommerce/createSellerProfile",
     addProduct:"/ecommerce/createProduct",
     getAllProducts:"/ecommerce/getAllProducts",
     deleteProductById:"/ecommerce/deleteProductById",
     getProductById:"/ecommerce/getProductById",
     updateVariant:"/ecommerce/updateVariant",
     deleteVariant:"/ecommerce/deleteVariant",
     updateProductById:"/ecommerce/updateProductById",
     getVariantById:"/ecommerce/getVariantById",
     addToCart:"/ecommerce/addToCart",
     addToWishlist:"/ecommerce/addToWishlist",
     getWishlistByUser:"/ecommerce/getWishlistByUser",
     removeFromWishlist:"/ecommerce/removeFromWishlist"
}


export default endpoints