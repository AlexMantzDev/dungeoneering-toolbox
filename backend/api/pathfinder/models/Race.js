import mongoose from "mongoose";

const sizes = [
  "diminutive",
  "tiny",
  "small",
  "medium",
  "large",
  "huge",
  "gargantuan",
  "colossal",
];

const RaceSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  name: { type: String, required: true, unique: false },
  description: { type: String, required: true },
  ability_score_modifiers: {
    strength: { type: Number, required: true },
    dexterity: { type: Number, required: true },
    constitution: { type: Number, required: true },
    intelligence: { type: Number, required: true },
    wisdom: { type: Number, required: true },
    charisma: { type: Number, required: true },
    custom: { type: Number },
  },
  size: { type: String, enum: sizes, required: true },
  speed: { type: Number, required: true },
  languages: [{ type: String, required: true }],
  traits: [{ type: String, required: true }], //TODO: create a separate model for abilities
  weapon_familiarity: [{ type: String }],
});

const RaceModel = mongoose.model("race", RaceSchema);

export default RaceModel;
