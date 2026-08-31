const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URL || process.env.LOCAL_MONGO_URL || 'mongodb://127.0.0.1:27017/events-management';

// Prevent requests from hanging indefinitely if database is not reachable
mongoose.set('bufferTimeoutMS', 3000);

const connectDB = async () => {
    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
        });
        const isAtlas = mongoUri.includes('mongodb+srv') || mongoUri.includes('.mongodb.net');
        console.log(`Database Connection Established Successfully (${isAtlas ? 'MongoDB Atlas Cloud' : 'Local MongoDB'})`);
    } catch (err) {
        console.error(" MongoDB Atlas Connection Error:", err.message);
        // If Atlas URI fails and local fallback exists, try connecting locally
        if (process.env.LOCAL_MONGO_URL && mongoUri !== process.env.LOCAL_MONGO_URL) {
            try {
                console.log("Attempting fallback connection to Local MongoDB...");
                await mongoose.connect(process.env.LOCAL_MONGO_URL, { serverSelectionTimeoutMS: 3000 });
                console.log(" Connected to fallback Local MongoDB successfully");
            } catch (fallbackErr) {
                console.error("Fallback connection also failed:", fallbackErr.message);
                console.log("Setup Instruction: Place your MongoDB Atlas connection string in eventwebb/.env: MONGO_URL=mongodb+srv://<user>:<password>@cluster0.xxx.mongodb.net/events-management?retryWrites=true&w=majority");
            }
        } else {
            console.log("Setup Instruction: Place your MongoDB Atlas connection string in eventwebb/.env: MONGO_URL=mongodb+srv://<user>:<password>@cluster0.xxx.mongodb.net/events-management?retryWrites=true&w=majority");
        }
    }
};

connectDB();

mongoose.connection.on('disconnected', () => {
    console.warn('⚠️ MongoDB connection lost.');
});

mongoose.connection.on('reconnected', () => {
    console.log('✅ MongoDB reconnected successfully.');
});

module.exports = mongoose;

