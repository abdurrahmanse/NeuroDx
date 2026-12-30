import { format, parseISO } from "date-fns";

export const formatDate = (iso: string) => format(parseISO(iso), "d MMMM yyyy");
