import { Schema } from "mongoose";
import User from "./User.model";

const meetingSchema = new Schema({
    userId: {
        type : String,
    },
    meetingCode: {
        type : String,
        required: true
    },
    date : {
        type: Date,
        default: Date.now,
        required: true,
    }
});

const Meeting = moongoose.model("Meeting", meetingSchema);

export default Meeting;