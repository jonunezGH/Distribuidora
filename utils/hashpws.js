const bcrypt = require('bcrypt');

hashPassword = (password) =>{
    const saltRounds = 10;
    return new Promise ((resolve,reject)=>{
        bcrypt.genSalt(saltRounds, (err, salt) => {
            if (err) {
                // Handle error
                return reject(err);
            }
            bcrypt.hash(password, salt, (err, hash) => {
                if (err) {
                    // Handle error
                    return reject(err);
                }
            // Hashing successful, 'hash' contains the hashed password
            resolve(hash);
            });
        })
    })
}

authPassword = (passwordIngresada,passwordDB) =>{
    return new Promise ((resolve,reject)=>{
        bcrypt.compare(passwordIngresada,passwordDB,(err,result)=>{
            if(err){
                console.error("Error comparando contraseñas",err);
                reject(err);
            }
            if(result){
                console.log("Contraseña autenticada!");
                resolve(result);
            }else{
                console.log("Contraseña incorrecta");
                reject("Contraseña incorrecta");
            }
        })
    })
}



module.exports = {hashPassword,authPassword};