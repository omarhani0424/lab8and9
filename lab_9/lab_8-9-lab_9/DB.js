const mongoose = require ('mongoose');
const uri = 'mongodb+srv://yomna_db_user:qRN9T7p9RG5vXxu7@cluster0.s1lim9u.mongodb.net/?appName=Cluster0'
const databaseConnect = async ()=> {
    try {
        await mongoose.connect(uri);
        console.log('database connected successfully');
    }
    catch(error){
        console.log(error);
    }
}

module.exports = databaseConnect;