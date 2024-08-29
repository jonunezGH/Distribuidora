const bcrypt = require('bcrypt');

hashPassword = (password) =>{
    const saltRounds = 10;
    bcrypt.genSalt(saltRounds, (err, salt) => {
        if (err) {
            // Handle error
            return err;
        }
        bcrypt.hash(password, salt, (err, hash) => {
            if (err) {
                // Handle error
                return err;
            }
        // Hashing successful, 'hash' contains the hashed password
        console.log(hash);
        console.log(typeof(hash))
        return hash;
        });
    })
}

module.exports = hashPassword;
