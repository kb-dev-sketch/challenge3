import React, { useEffect, useState } from "react";
import image from "/image-jeremy.png";
import workIcon from "/icon-work.svg";
import playIcon from "/icon-play.svg";
import socialIcon from "/icon-social.svg";
import studyIcon from "/icon-study.svg";
import exerciseIcon from "/icon-exercise.svg";
import selfcareIcon from "/icon-self-care.svg";
import "/components/dashboard.css";

// ✅ ICONS (FIXED)
const icons = {
  Work: workIcon,
  Play: playIcon,
  Study: studyIcon,
  Exercise: exerciseIcon,
  Social: socialIcon,
  "Self Care": selfcareIcon,
};

// ✅ COLORS (FIXED)
const colors = {
  Work: "hsl(15, 100%, 70%)",
  Play: "hsl(195, 74%, 62%)",
  Study: "hsl(348, 100%, 68%)",
  Exercise: "hsl(145, 58%, 55%)",
  Social: "hsl(264, 64%, 52%)",
  "Self Care": "hsl(43, 84%, 65%)",
};
const Weeklydashboard = () => {
  const [data, setData] = useState([]);
  const [type, setType] = useState("weekly");
  const previousLabel = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  };

  // ✅ FETCH DATA
  useEffect(() => {
fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);
  return (
    <div className="container">
      <div className="sub-container">

        {/* 👤 PROFILE */}
        <div className="introduction">
          <div className="intro-top">
            <img className="user-image" src={image} alt="" />
            <div className="text">
              <p >Report for</p>
              <h4 >Jeremy Robson</h4>
            </div>
          </div>
          <div className="intro-bottom">
            <button
              className={type === "daily" ? "active" : ""}
              onClick={() => setType("daily")}
            >
              Daily
            </button>
            <button
              className={type === "weekly" ? "active" : ""}
              onClick={() => setType("weekly")}
            >
              Weekly
            </button>
            <button
              className={type === "monthly" ? "active" : ""}
              onClick={() => setType("monthly")}
            >
              Monthly
            </button>
          </div>
        </div>
<div className="cards">
  {data.map((item, index) => (
    <div className="card" key={index}>
      {/* TOP PART (yahi color chahiye) */}
      <div
        className="card-top"
        style={{ backgroundColor: colors[item.title] }}
      >
        <img src={icons[item.title]} alt="" />
      </div>
      <div className="card-body">
        <div className="card-header">
          <p>{item.title}</p>
          <span>•••</span>
        </div>
        <div className="card-bottom">
          <h2>{item.timeframes[type].current} hrs</h2>
          <p className="last">
            {previousLabel[type]} - {item.timeframes[type].previous} hrs
          </p>
        </div>
      </div>
    </div>
  ))}
</div>
      </div>
    </div>
  );
};

export default Weeklydashboard;