import { client } from "./client";

export const getOwners = async () => {
  const response = await client.get("/owners");
  return response.data;
};
