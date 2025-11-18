import { sql } from "../config/db.js"



export const addStore = async(req,res)=>{
    const{store_name,address,overal_ratings,rating_sum} = req.body

    if(!store_name || !address){
            return res.status(400).json({sucess:false,message:"All fields are required"})
        }
    try {
        const newStore = await sql`
        INSERT INTO stores2 (store_name,address)
        VALUES (${store_name},${address})
        RETURNING *`

        res.status(201).json({sucess:true,data:newStore[0]})
        
    } catch (error) {
        console.log("error in addStore",error)
        return res.status(500).json({sucess:false,message:error.message})
    }
}


export const getStore = async(req,res)=>{
    const {id} = req.params

    try {
        const product = await sql`
        SELECT * FROM stores2
        `;
        res.status(200).json({sucess:true,data:product[0]})
    } catch (error) {
        console.log("error in getProducts",error)
        return res.status(500).json({sucess:false,message:error.message})
    }
}

export const updateProduct = async(req,res)=>{
    const {id} = req.params;
    const{name,price,image} = req.body;

    try {
        const updateProduct = await sql`
        UPDATE products
        SET name=${name},price=${price},image=${image}
        WHERE id=${id}
        RETURNING *`

        if(updateProduct.length === 0) {
            return res.status(404).json({
                sucess:false,
                message:"Product not found"
            })
        }
        res.status(200).json({sucess:true,data:updateProduct[0]})
    } catch (error) {
        console.log("error in updateProducts",error)
        return res.status(500).json({sucess:false,message:error.message})
    }
}

export const deleteProduct = async(req,res)=>{
    const {id} = req.res;
    const deletedProduct = await sql`
     DELETE FROM products WHERE id=${id} RETURNING *;
    `
    if(deleteProduct.length === 0){
        res.status(200).json({sucess:false,message:"Product not found"})
    }
    res.status(200).json({sucess:true,data:deletedProduct[0]})
    try {
        
    } catch (error) {
        console.log("error in deleteProducts",error)
        return res.status(500).json({sucess:false,message:error.message})
    }
}