const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();

const port = process.env.PORT || 8000;
app.use(cors())
app.use(express.json())


const uri = `mongodb+srv://msraziz97_db_user:l08VXQsxPi1dGCPH@authority-ledger.vworqap.mongodb.net/?appName=Authority-Ledger`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});
async function run() {
    try {
        await client.connect();

       }
    finally {
        /* await client.close(); */
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send("Archivek server is running")
})


app.listen(port, () => {
    console.log("Archivek server is runnig in port : ", port);
})
