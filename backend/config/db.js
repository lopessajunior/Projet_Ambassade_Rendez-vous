import { MongoClient } from 'mongodb';

let dbConnection;

export const connectDB = async () => {
    if (dbConnection) return dbConnection;

    const uri = process.env.MONGO_URI;
    if (!uri) {
        console.error('Erro: A variável MONGO_URI não está definida no ficheiro .env');
        process.exit(1);
    }

    try {
        const client = new MongoClient(uri);
        await client.connect();
        dbConnection = client.db('embaixada_db');
        console.log('MongoDB Driver conectado com sucesso (ES Modules)!');
        return dbConnection;
    } catch (error) {
        console.error('Erro ao conectar ao MongoDB:', error.message);
        process.exit(1);
    }
};

export const getDB = () => {
    if (!dbConnection) {
        throw new Error('Execute connectDB primeiro antes de chamar getDB.');
    }
    return dbConnection;
};
