import { describe, expect, it } from "vitest";
import { spec } from "./openapi";
import { LEVELS, REGIONS } from "./trails";

const list = spec.paths["/trails"].get;
const param = (name) => list.parameters.find((item) => item.name === name);

describe("the description of the api", () => {
  it("lists the parameters that the list handler reads", () => {
    const names = list.parameters.map((item) => item.name).sort();
    expect(names).toEqual(["level", "limit", "page", "region"]);
  });

  it("documents the values that the code accepts", () => {
    expect(param("region").schema.enum).toEqual(REGIONS);
    expect(param("level").schema.enum).toEqual(LEVELS);
  });

  it("documents the answers of the gate on every endpoint", () => {
    for (const path of Object.values(spec.paths)) {
      for (const operation of Object.values(path)) {
        const codes = Object.keys(operation.responses);
        expect(codes).toEqual(expect.arrayContaining(["401", "429"]));
      }
    }
  });
});
