const mongoose = require("mongoose");
const InvestmentPlan = require("../models/InvestmentPlan");

const seedPlans = async () => {
  const plans = [
    {
      name: "Basic Plan",
      minAmount: 100,
      maxAmount: 250,
      durationDays: 1,
      interestRate: 10, // Based on range 3,500 - 10,000
    },
    {
      name: "Standard Plan",
      minAmount: 300,
      maxAmount: 500,
      durationDays: 1,
      interestRate: 15, // Based on range 10,000 - 20,000
    },
    {
      name: "Premium Plan",
      minAmount: 600,
      maxAmount: 1000,
      durationDays: 1,
      interestRate: 18, // Based on range 21,000 - 40,000
    },
    {
      name: "Elite Plan",
      minAmount: 1500,
      maxAmount: 5000,
      durationDays: 1,
      interestRate: 23, // Based on range 45,000 - 100,000
    },
  ];

  try {
    for (const plan of plans) {
      const existingPlan = await InvestmentPlan.findOne({ name: plan.name });
      if (!existingPlan) {
        await InvestmentPlan.create(plan);
        console.log(`Added plan: ${plan.name}`);
      } else {
        console.log(`Plan ${plan.name} already exists`);
      }
    }
    console.log("Investment plans seeded successfully!");
  } catch (error) {
    console.error("Error seeding investment plans:", error);
  }
};

module.exports = seedPlans;
