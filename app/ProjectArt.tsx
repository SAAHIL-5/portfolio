import type { Project } from "./data";

// Illustrative project previews. These are not captures of personal accounts.
const artwork = {
  task: (
    <span className="window board" aria-hidden="true">
      <span className="bar">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span className="minirow">
        <span className="sidebar">
          <b>
            <em>✓</em> Workspace
          </b>
          <span>Overview</span>
          <strong>Projects</strong>
          <span>My tasks</span>
          <span>Team</span>
        </span>
        <span className="boardmain">
          <b>Product launch</b>
          <span className="views">Board　　 List　　 Calendar</span>
          <span className="kanban">
            <span>
              To do
              <i>
                Design review<small>Design</small>
              </i>
              <i>Plan release</i>
            </span>
            <span>
              In progress
              <i>
                Build homepage<small>Development</small>
              </i>
              <i>API tests</i>
            </span>
            <span>
              Done
              <i>
                Wireframes<small>Design</small>
              </i>
              <i>Project brief</i>
            </span>
          </span>
        </span>
      </span>
    </span>
  ),
  craft: (
    <span className="window studio" aria-hidden="true">
      <span className="bar">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span className="minihead">
        <b>✦ CraftIQ</b>
        <small>Get started</small>
      </span>
      <span className="craftbody">
        <b>
          Create with <em>AI.</em>
        </b>
        <span>Write, generate and edit in one place.</span>
        <span className="chips">
          <i>Article writer</i>
          <i>Image generator</i>
          <i>Photo editor</i>
        </span>
      </span>
      <span className="aurora"></span>
    </span>
  ),
  konnect: (
    <span className="window network" aria-hidden="true">
      <span className="bar">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span className="minihead">
        <b>konnect</b>
        <span>Feed　　 Messages　　 Profile</span>
      </span>
      <span className="feed">
        <span className="update">
          <b>
            <i></i> Sahil Kumar
          </b>
          <span>Above the clouds.</span>
          <span className="photo"></span>
        </span>
        <span className="friends">
          Connections
          <span>
            <i></i> Aditi
          </span>
          <span>
            <i></i> Aryan
          </span>
          <span>
            <i></i> Rohan
          </span>
        </span>
      </span>
    </span>
  ),
};
export function ProjectArt({ id }: { id: Project["id"] }) {
  return artwork[id];
}
