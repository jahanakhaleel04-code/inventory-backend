export const validateItem = (req,res,next)=>{
    const {name,price,qty,category} = req.body
    if(!name || !price || !qty || !category)
    {
        return res.json({message:'All fields are required'})
    }
    next()
}

export const validateUpdateItem = (req,res,next)=>{
    const {name,price,qty,category} = req.body
    if(!name && !price && !qty && !category)
    {
        return res.json({message:'At least one field is required'})
    }
    next()
}