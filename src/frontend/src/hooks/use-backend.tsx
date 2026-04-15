import { useActor } from "@caffeineai/core-infrastructure";
import { type Backend, createActor } from "../backend";

// useBackend returns a typed actor that maps to backend methods
// When backend methods are bound via bindgen, call them via actor.methodName()
export function useBackend(): { actor: Backend | null; isFetching: boolean } {
  const { actor, isFetching } = useActor<Backend>(createActor);
  return { actor, isFetching };
}
