import mongoose from "mongoose";

const alignmentOptions = [
  "lawful good",
  "neutral good",
  "chaotic good",
  "lawful neutral",
  "true neutral",
  "chaotic neutral",
  "lawful evil",
  "neutral evil",
  "chaotic evil",
  "any",
];

const Class = new mongoose.Schema({
  name: { type: String, required: true },
  hit_die: {
    type: String,
    required: true,
  },
  alignment: { type: String, enum: alignmentOptions, required: true },
  class_skills: [{ type: String, required: true }],
  skill_ranks_per_level: { type: Number, required: true },
  proficiencies: {
    type: {
      weapons: [{ type: String }],
      armor: [{ type: String }],
      shields: [{ type: String }],
      weapon_exceptions: [{ type: String }],
      armor_exceptions: [{ type: String }],
      shield_exceptions: [{ type: String }],
    },
    required: true,
  },
  base_attack_bonuses: [{ type: Number, required: true }],
  saving_throws: {
    fortitude: [{ type: Number, required: true }],
    reflex: [{ type: Number, required: true }],
    will: [{ type: Number, required: true }],
  },
});

const ClassModel = mongoose.model("class", Class);

export default ClassModel;
