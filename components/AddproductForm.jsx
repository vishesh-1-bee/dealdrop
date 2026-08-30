"use client"
import { Button, Input } from "@base-ui/react";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const AddproductForm = ({ user }) => {
    const [url, seturl] = useState("")
    const [loading, setLoading] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault();

    }
    return (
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
            disabled={loading}
            size={"lg"} >
                {loading ? (
                    <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        <span>Adding Product</span>
                    </>
                ) : "Track price"}
            </Button>
        </form>
    )
}
export default AddproductForm;