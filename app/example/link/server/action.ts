"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function action() {
  revalidatePath("/example/image"); //if new data reload
  redirect("/example/image"); //redirect to image page
}
