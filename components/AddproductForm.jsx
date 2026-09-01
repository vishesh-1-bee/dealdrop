"use client"
import { Button, Input } from "@base-ui/react";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { AuthModel } from "./ui/AuthModel";
import { addProducts } from "@/app/actions";
import { toast } from "sonner";

const AddproductForm = ({ user }) => {
    const [url, seturl] = useState("")
    const [loading, setLoading] = useState(false)
    const [showAuthModel , setShowAuthModel] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            setShowAuthModel(true)
            return;
        }
        setLoading(true);
         const formData = new FormData();

      // Use React state directly
      formData.append("url", url.trim());

      console.log("Submitted URL:", formData.get("url"));

        const result = await addProducts(formData);
        if (result.error) {
            toast.error(result.error)
        }else{
            toast.success(result.message || "product tracked successfully!")
            seturl("")
        }
        setLoading(false);
    }
    return (
        <>
        <form className="w-full max-w-xl mx-auto flex gap-3 justify-center"
            onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row ">
                <Input type="url"
                    value={url}
                    onChange={(e) => seturl(e.target.value)}
                    placeholder="enter the product url"
                    className="h-12 text-base w-96 rounded-md p-1"
                    required
                    disabled={loading}
                ></Input>

            </div>
            <Button className="bg-orange-500 hover:bg-orange-600  p-2  rounded-lg cursor-pointer text-white font-medium" 
            type="submit"
            disabled={loading}           size={"lg"} >
                {loading ? (
                    <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        <span>Adding Product</span>
                    </>
                ) : "Track price"}
            </Button>
        </form>
        <AuthModel isOpen={showAuthModel} onClose={() => setShowAuthModel(false)} />


        </>
    )
}
export default AddproductForm;