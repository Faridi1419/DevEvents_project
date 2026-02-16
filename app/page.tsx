import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import events from "@/lib/constants";


const home = () => {
    return (

          <section>
              <h1 className="text-center">
                  The Hub for Every Dev <br/>
                  Event You can not miss
              </h1>
              <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in one place</p>
              <ExploreBtn/>

              <div className="mt-20 space-y-10">
                  <h3>Featured Events</h3>
              </div>

              <ul className="events">
                  {events.map(event => (
                      <li key={event.title}>
                          <EventCard  {...event}/>
                      </li>
                  ))}

              </ul>

          </section>


    );
};

export default home;