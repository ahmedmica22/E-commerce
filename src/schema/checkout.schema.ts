import * as z from "zod";

export const checkoutSchema = z.object({
  details: z.string().nonempty("deatils can`t be empty"),
  phone: z.string().nonempty("deatils can`t be empty").regex((/^01[0125][0-9]{8}$/), "invalid phone number"),
  city: z.string().nonempty("city can`t be empty"),
  
});

export type checkoutSchemaType = z.infer<typeof checkoutSchema>;
