import ActivitiesHero from "../components/activities/ActivitiesHero";
import ActivitiesToday from "../components/activities/ActivitiesToday";
import ActivitiesTomorrow from "../components/activities/ActivitiesTomorrow";
import "../styles/activities.css";

export default function Activities() {
  return (
    <div className="page-enter act">
      <ActivitiesHero />
      <ActivitiesToday />
      <ActivitiesTomorrow />
    </div>
  );
}