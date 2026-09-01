"use server"

import { scrapedata } from "@/lib/firecrawl";
import { createClient } from "@/lib/server.js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
  redirect("/");
}

// code to add the products in the db  using supabase 
// action code flow ->scraping -> upsert product -> price history if needed -> send notification if price drop
export async function addProducts(formData) {
  const url = formData.get("url");

  if (!url) {
    return { error: "URL is required" }
  }

  try {
    const supabase = await createClient();
    // geeting the user data
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { error: "unauthorized" }
    }
    // now scrape the dta with firecrawl and save the data 

    const productData = await scrapedata(url);
    if (!productData.currentPrice || !productData.productName) {
      console.log(productData, "productdata");

      return { error: "failed to extract product data from the url" }
    }

    const newPrice = parseFloat(productData.currentPrice);
    const currency = productData.currencyCode || "USD";

    //if product exist then update the existing product data
    const { data: existingProduct } = await supabase.from("products")
      .select("id, current_price").eq("user_id", user.id).eq("url", url).single();

    const isUpdate = !!existingProduct;

    //upsert product (insert or update on user_id + url)
    const { data: product, error } = await supabase.from("products")
      .upsert({
        user_id: user.id,
        name: productData.productName,
        url: url,
        current_price: newPrice,
        currency: currency,
        image_url: productData.productImageUrl || "",
        updated_at: new Date().toISOString()
      },
        {
          //id is primary key
          onConflict: "user_id , url",
          ignoreDuplicates: false
        }
      )
      .select().single();

      if(error)throw  error;

      //add to the price history table its a new product or update
      const historyAdd = !isUpdate || existingProduct.current_price !== newPrice;
      
      if(historyAdd){
        await supabase.from("price_history")
        .insert({
          product_id : product.id,
          price : newPrice,
          currency : currency,
          created_at : new Date().toISOString()
        })
      }

      revalidatePath("/")
      //return success message
      return {
        success: true,
        product,
        message: isUpdate ? "price updated with latest price" : "Product added successfully"
      }
  } catch (error) {
    console.error("add product error", error)
    return { error: error.message || "Something went wrong" }
  }
}

//deleting the products 
export async function deleteProduct(productId){
try {
 const supabase = await createClient()

 const {error} = await supabase.from("products").delete().eq("id",productId);
 if(error)throw error;

 revalidatePath("/");
 return{success : true};
} catch (error) {
  return {"msg": error.message}
  console.log(error);
}
  }

  //getting all the product for particular user
  export async function getProducts(){
    try {
      const supabase = await createClient()
      const {data , error}= await supabase.from("products").select("*").order("updated_at",{ascending:false})

      if(error)throw error;
      return data || []
      
      
    } catch (error) {
      return {"msg": error.message}
    }
  }

  //geting the price history for the product 

  export async function getPriceHistory(productId){
    try {
      const supabase = await createClient()
      const {data , error} = await supabase.from("price_history").select("*")
      .eq("product_id",productId).order("created_at",{ascending:true});
      if(error)throw error;
      return data || []
    
      
    } catch (error) {
      return {"msg": error.message}
    }
  }