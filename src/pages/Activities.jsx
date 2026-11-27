import ActivitiesHero from "../components/activities/ActivitiesHero";
import ActivitiesIndex from "../components/activities/ActivitiesIndex";
import ActivitiesIntro from "../components/activities/ActivitiesIntro";
import ActivityBlock from "../components/activities/ActivityBlock";
import ActivitiesCTA from "../components/activities/ActivitiesCTA";
import { activities } from "../data/activitiesData";

export default function Activities() {
  return (
    <div className="page-enter">
      <ActivitiesHero />
      <ActivitiesIndex />
      <ActivitiesIntro />
      {activities.map((item, index) => (
        <ActivityBlock key={item.key} item={item} index={index} />
      ))}
      <ActivitiesCTA />
    </div>
  );
}