import items from '../model/inventoryData.js'

export const createItem = (req,res)=>{
    const {name,price,qty,category} = req.body
    if(!name || !price || !qty || !category)
    {
        return res.json({message:'All fields are required'})
    }
    const newItem = {
        id:items.length + 1,
        name,
        price,
        qty,
        category
    }
    items.push(newItem)
    res.json({message:'Item added successfully'})       
}

export const getItems = (req,res)=>{
    const search = req.query.search
    if(search)
    {
        const filteredItems = items.filter((item)=>{
            return item.name.toLowerCase().includes(search.toLowerCase())
        })
        return res.json(filteredItems)
    }
    const category = req.query.category
    if(category)
    {
        const filteredItems = items.filter((item)=>{
            return item.category.toLowerCase() === category.toLowerCase()
        })
        return res.json(filteredItems)
    }   
    if(items.length === 0)
    {
        return res.json({message:'No items found'})
    }   

    res.json(items)
}

export const updateItem = (req,res)=>{
    const id = req.params.id
    const item = items.find((x)=>{
        return x.id == id
    })
    if(!item)
    {
        return res.json({message:'Item not found'})
    }
    const {name,price,qty,category} = req.body
    if(name) item.name = name
    if(price) item.price = price
    if(qty) item.qty = qty
    if(category) item.category = category
    res.json({message:'Item updated successfully'})
}

export const deleteItem = (req,res)=>{
    const id = req.params.id
    const index = items.findIndex((x)=>{
        return x.id == id
    })
    if(index === -1)
    {
        return res.json({message:'Item not found'})
    }
    items.splice(index,1)                           
    res.json({message:'Item deleted successfully'})
}   