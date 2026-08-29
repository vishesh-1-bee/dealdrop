import { Firecrawl } from 'firecrawl';

const firecrawl = new Firecrawl({apiKey: process.env.FIRECRAWL_URL});

export async function scrapedata(url) {
   try {
    const result = await firecrawl.scrape(url,{
          formats: [
        {
            "type": "json",
            "schema": {
                "type": "object",
                "required": [
                    "productName",
                    "currentPrice"
                ],
                "properties": {
                    "productName": {
                        "type": "string"
                      },
                    "currentPrice": {
                        "type": "string"
                    },
                    "currencyCode": {
                        "type": "string"
                    },
                    "productImageUrl": {
                        "type": "string"
                    }
                }
            },
            prompt: "Extract the product name as 'productName', current price as a number as 'currentPrice',\ncurrency code (USD, EUR, etc) as 'currencyCode', and product image URL as\n'productImageUrl' if available"
        }
    ]
    
    });
   
    const extracteddata = result.json;
     console.log(extracteddata);
     if (!extracteddata && !extracteddata.productName) {
        throw new error("no data available in the url")
     }
     return extracteddata
   } catch (error) {
    console.log("firecrawl erroe" , error);
    
     throw new Error(`failed to extract product from {url} 
     ${error.message}`)
   }
}