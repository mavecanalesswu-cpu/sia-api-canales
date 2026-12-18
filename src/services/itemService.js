const itemRepository = require("../respositories/itemRespository");


async function getAllItems(){
    return await itemRepository.getAllItems();
}


async function getItemById(itemId) {
 const item = await itemRepository.getItemById(itemId);
 
 if (item){
    const error = new Error ("item not found");
    error.statusCode = 404 ;
    throw error;
 }


 return item;
}


module.exports ={
    getAllItems,
    getItemById,
};