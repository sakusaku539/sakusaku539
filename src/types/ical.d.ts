declare module 'ical.js' {
  export class Component {
    constructor(jCal: unknown);
    static fromString(icsString: string): Component;
    getAllSubcomponents(name: string): Component[];
    getFirstPropertyValue(name: string): unknown;
  }

  export class Event {
    constructor(component: Component);
    summary: string;
    description: string;
    startDate: Time;
    endDate: Time;
    duration: Duration;
  }

  export class Time {
    toJSDate(): Date;
    zone: Timezone | null;
  }

  export class Duration {
    toSeconds(): number;
  }

  export class Timezone {
    tzid: string;
  }

  export function parse(icsString: string): unknown;
}
