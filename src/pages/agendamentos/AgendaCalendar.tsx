import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

interface Props {
  events: any[];
}

export function AgendaCalendar({ events }: Props) {
  return (
    <FullCalendar
      plugins={[timeGridPlugin, interactionPlugin]}
      initialView="timeGridWeek"
      slotMinTime="06:00:00"
      slotMaxTime="22:00:00"
      slotDuration="00:15:00"
      slotLabelInterval="00:30:00"
      snapDuration="00:15:00"
      selectable
      editable
      events={events}
      height="auto"
    />
  );
}