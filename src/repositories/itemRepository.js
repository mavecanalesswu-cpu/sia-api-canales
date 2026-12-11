const supabase = require("..config/supabaseClient");

async function getAllItems() {
    const { date, error } = await supabase
    .from("items")
    .select("*")
    .order("created_at", {ascending: false });

    if (error) {
        throw error;
    }

    return data;
}