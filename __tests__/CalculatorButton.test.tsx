import React from "react";
import renderer, { act } from "react-test-renderer";
import CalculatorButton from "../components/CalculatorButton";

describe("CalculatorButton Component", () => {
  it("renders correctly and matches snapshot", () => {
    let root: any;
    act(() => {
      root = renderer.create(<CalculatorButton label="1" onPress={() => {}} />);
    });
    
    expect(root.toJSON()).toMatchSnapshot();
  });
});
