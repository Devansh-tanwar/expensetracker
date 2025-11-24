const multer= require("multer");
const storage= multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname);
    }
});

const filefilter= (req,file,cb)=>{  
    const allowedTypes=["image/jpeg","image/jpg","image/png"];
    if(allowedTypes.includes(file.mimetype)){
        cb(null,true);
    }else{
        cb(new Error('only.jpeg and .png formats are alllowed'),false);
    }
};
const upload = multer({storage,filefilter});
module.exports= upload