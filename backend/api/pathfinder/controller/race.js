import Race from "../models/Race.js";

/**
 * Creates a new race.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with success message
 */
export const createRace = async (req, res) => {
  try {
    const user = req.user;
    const {
      name,
      description,
      abilityScoreModifiers,
      size,
      speed,
      languages,
      traits,
      weaponFamiliarity,
    } = req.body;
    const existingRace = await Race.findOne({ name });
    if (existingRace) {
      return res.status(400).json({ message: "Race already exists" });
    }
    // If admin, user_id is null and the race is global
    if (user.role === "admin") {
      const newRace = new Race({
        name: name.toLowerCase(),
        description,
        ability_score_modifiers: abilityScoreModifiers,
        size,
        speed,
        languages: languages.map((lang) => lang.toLowerCase()),
        traits: traits.map((trait) => trait.toLowerCase()),
        weapon_familiarity: weaponFamiliarity.map((weapon) =>
          weapon.toLowerCase()
        ),
      });
      const savedRace = await newRace.save();
      return res
        .status(201)
        .json({ message: "Race created successfully", raceId: savedRace._id });
    }
    // If regular user, user_id is set to their ID and the race is private
    else {
      const newRace = new Race({
        user_id: user.userId,
        name,
        description,
        ability_score_modifiers: abilityScoreModifiers,
        size,
        speed,
        languages,
        traits,
        weapon_familiarity: weaponFamiliarity,
      });
      const savedRace = await newRace.save();
      res
        .status(201)
        .json({ message: "Race created successfully", raceId: savedRace._id });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Retrieves all races.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with list of races
 */
export const getAllRaces = async (req, res) => {
  try {
    const searchParams = req.query;
    const user = req.user;
    const races = await Race.find({
      $or: [{ user_id: user.userId }, { user_id: null }],
      $and: Object.entries(searchParams).map(([key, value]) => ({
        [key]: value.toLowerCase(),
      })),
    });
    res.status(200).json(races);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Retrieves race by ID.
 * @param {*} req Request object
 * @param {*} res Response object
 * @returns Response with race data
 */
export const getRaceById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;
    const race = await Race.findOne({
      _id: id,
      $or: [{ user_id: user.userId }, { user_id: null }],
    });
    if (!race) {
      return res.status(404).json({ message: "Race not found" });
    }
    res.status(200).json(race);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
