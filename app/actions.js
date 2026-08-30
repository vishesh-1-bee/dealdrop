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

// code to add the products in the db
export async function addProducts(fornData) {
   const url = formData.get("url");

   if (!url) {
     return{  error :"URL is required"}
   }

  try {
    const supabase = await createClient();
    // geeting the user data
    const {data:{user}} = await supabase.auth.getUser();
    if (!user) {
        return{error:"unauthorized"}
    }
    // now scrape the dta with firecrawal

    const productData = await scrapedata(url);
    if (!productData.currentPrice || !productData.productName) {
        console.log(productData , "productdata");
        
       return {error : "failed to extract product data from th eurl"}
    }
    
    
  } catch (error) {
    return {error: error.message}
  }

}
