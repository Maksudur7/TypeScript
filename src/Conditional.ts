import 'dotenv/config';

// conditional type : ja type condition ar upor nirvorsheel

type A = null
type B = undefined

type C = A extends null ? true : false ;

type RichPeoplesVehicle = {
    bike :string;
    car : string;
    ship : string;
}

type CheckVehicle<T> = T extends keyof RichPeoplesVehicle ? true : false

type HasBike = CheckVehicle<"bike">;
