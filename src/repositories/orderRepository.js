//Mark Levi Canales

const supabase = require("../config/supabaseClient");


async function getAllOrders() {
    const { data, error } = await supabase
        .from("orders")
        .select(`
            *,
            order_items (
                *,
                items (*)
            )
        `)
        .order("created_at", { ascending: true });


    if (error) {
        throw error;
    }


    return data;
}


async function getOrderById(orderId) {
    const { data, error } = await supabase
        .from("orders")
        .select(`
            *,
            order_items (
                *,
                items (*)
            )
        `)
        .eq("id", orderId)
        .single();


    if (error) {
        if (error.code === "PGRST116") {
            return null;
        }


        throw error;
    }


    return data;
}


async function getOrdersByUserId(userId) {
    const { data, error } = await supabase
        .from("orders")
        .select(`
            *,
            order_items (
                *,
                items (*)
            )
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: true });


    if (error) {
        throw error;
    }


    return data;
}


async function createOrder(orderData) {
    const { data, error } = await supabase
        .from("orders")
        .insert(orderData)
        .select()
        .single();


    if (error) {
        throw error;
    }


    return data;
}


module.exports = {
    getAllOrders,
    getOrderById,
    getOrdersByUserId,
    createOrder,
};