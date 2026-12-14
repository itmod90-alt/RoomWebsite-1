import "dotenv/config";
import mongoose from "mongoose";
import { User } from "./models/userSchema.js";
import { Room } from "./models/roomSchema.js";
import { Inquiry } from "./models/inquirySchema.js";

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const places = {
  Jaipur: ["Malviya Nagar", "Vaishali Nagar", "Mansarovar", "C-Scheme", "Jagatpura"],
  Udaipur: ["Hiran Magri", "Sector 4", "Fatehpura", "Pratap Nagar", "Bhuwana"],
  Jodhpur: ["Shastri Nagar", "Ratanada", "Sardarpura", "Paota", "Basni"],
  Kota: ["Talwandi", "Rajeev Gandhi Nagar", "Vigyan Nagar", "Mahaveer Nagar", "Indra Vihar"],
  Delhi: ["Laxmi Nagar", "Mukherjee Nagar", "Saket", "Dwarka", "Rohini"],
  Indore: ["Vijay Nagar", "Palasia", "Bhawarkua", "Rau", "Sudama Nagar"],
};

const roomTypes = ["Single", "Double", "PG", "1BHK", "2BHK"];
const suitable = ["Gents", "Ladies", "Family"];
const allFacilities = ["WiFi", "AC", "Food", "Parking", "Geyser", "Attached Bath", "Laundry"];
const descriptions = [
  "Clean and well ventilated room with good natural light. Peaceful area, market and bus stop nearby.",
  "Spacious room in a safe locality. 24x7 water supply and power backup available for all tenants.",
  "Newly painted room with proper cupboard and study table. Ideal for students and working people.",
  "Fully maintained property with friendly owner. Metro and main road are within walking distance.",
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI, { dbName: "ROOM_RENTAL" });
  console.log("Database connected");

  // Purana seed data hatao (sirf @seed.com wale users ka)
  const old = await User.find({ email: /@seed\.com$/ }).select("_id");
  const oldIds = old.map((u) => u._id);
  await Inquiry.deleteMany({ $or: [{ ownerId: { $in: oldIds } }, { tenantId: { $in: oldIds } }] });
  await Room.deleteMany({ postedBy: { $in: oldIds } });
  await User.deleteMany({ _id: { $in: oldIds } });

  // Users (password pre-save hook se apne aap hash hoga)
  const owners = [];
  for (let i = 1; i <= 5; i++) {
    owners.push(
      await User.create({
        name: `Owner Number${i}`,
        email: `owner${i}@seed.com`,
        phone: `98000000${10 + i}`,
        password: "Seed12345",
        role: "Owner",
      })
    );
  }
  const tenants = [];
  for (let i = 1; i <= 5; i++) {
    tenants.push(
      await User.create({
        name: `Tenant Number${i}`,
        email: `tenant${i}@seed.com`,
        phone: `97000000${10 + i}`,
        password: "Seed12345",
        role: "Tenant",
      })
    );
  }

  // Rooms
  const rooms = [];
  for (let i = 1; i <= 60; i++) {
    const city = pick(Object.keys(places));
    const area = pick(places[city]);
    const type = pick(roomTypes);
    const base = { Single: 3000, Double: 2500, PG: 4000, "1BHK": 7000, "2BHK": 11000 }[type];
    const rent = Math.round((base + rand(0, 4000)) / 100) * 100;
    const facilities = allFacilities.filter(() => Math.random() > 0.55);

    rooms.push({
      title: `${type} ${type.includes("BHK") ? "Flat" : "Room"} in ${area}`,
      description: pick(descriptions),
      city,
      area,
      address: `${rand(1, 250)}, ${area}, ${city}`,
      rent,
      deposit: rent * rand(1, 2),
      roomType: type,
      suitableFor: pick(suitable),
      furnished: pick(["Yes", "No"]),
      facilities,
      images: [1, 2, 3].map((n) => ({
        public_id: `seed_${i}_${n}`,
        url: `https://picsum.photos/seed/room${i}${n}/800/500`,
      })),
      isAvailable: Math.random() > 0.15,
      postedBy: pick(owners)._id,
    });
  }
  const created = await Room.insertMany(rooms);

  // Inquiries
  const inquiries = [];
  const used = new Set();
  const statuses = ["Pending", "Pending", "Accepted", "Rejected"];
  for (let i = 0; i < 40; i++) {
    const room = pick(created);
    const tenant = pick(tenants);
    const key = `${room._id}-${tenant._id}`;
    if (used.has(key)) continue;
    used.add(key);
    inquiries.push({
      roomId: room._id,
      ownerId: room.postedBy,
      tenantId: tenant._id,
      name: tenant.name,
      email: tenant.email,
      phone: tenant.phone,
      message: "Kya ye room abhi available hai? Main kal dekhne aa sakta hu.",
      status: pick(statuses),
    });
  }
  await Inquiry.insertMany(inquiries);

  console.log(`Done: ${owners.length} owners, ${tenants.length} tenants, ${created.length} rooms, ${inquiries.length} inquiries`);
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error("Seed error:", e.message);
  process.exit(1);
});