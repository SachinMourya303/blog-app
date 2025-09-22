import mongoose from "mongoose";

export const ConnectDB = async () => {
    await mongoose.connect('mongodb+srv://sachinmourya519:sachin123@cluster0.p9tbrz7.mongodb.net/blogs-app');
    console.log('DB Connected');
}