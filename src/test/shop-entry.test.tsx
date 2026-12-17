import { afterEach, it, expect, vi } from "vitest";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { routeTree } from "../routeTree.gen";
import { openCollection } from "../shop/lookbook";
import catalog from "./fixtures/preview.json";
vi.mock("../shop/lookbook", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../shop/lookbook")>()),
  openCollection: vi.fn(),
}));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
async function enter(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  render(<RouterProvider router={router} />);
  const input = await screen.findByLabelText("Senha de acesso");
  expect(document.querySelector(".dx")).toBeNull();
  fireEvent.change(input, { target: { value: "synthetic-test-value" } });
  return { router, input };
}
const data = { catalog, image: async () => "blob:testing", dispose: vi.fn() };
it("protects a direct product path, handles rejection and restores the requested page", async () => {
  const { input } = await enter("/produto/" + catalog.shop[0]);
  vi.mocked(openCollection)
    .mockRejectedValueOnce(Object.assign(Error("denied"), { name: "OperationError" }))
    .mockResolvedValueOnce(data);
  fireEvent.click(screen.getByText("Entrar"));
  await screen.findByText(/Senha incorreta/);
  expect(document.querySelector(".dx")).toBeNull();
  fireEvent.click(screen.getByText("Entrar"));
  await screen.findByText("Add to bag");
  expect(input).toHaveValue("");
  expect(document.querySelectorAll(".dx-track img")).toHaveLength(9);
});
it("keeps access through Shop now and the bag, then locks on pagehide", async () => {
  vi.mocked(openCollection).mockResolvedValue(data);
  const { router } = await enter("/");
  fireEvent.click(screen.getByText("Entrar"));
  fireEvent.click(await screen.findByText("Shop now"));
  await waitFor(() => expect(router.state.location.pathname).toBe("/colecao"));
  await waitFor(() => expect(document.querySelectorAll(".dx-grid .dx-card")).toHaveLength(5));
  fireEvent.click(document.querySelector(".dx-card a")!);
  await screen.findByText("Add to bag");
  fireEvent.click(screen.getByText("M"));
  const proto = HTMLDialogElement.prototype;
  Object.defineProperties(proto, {
    showModal: { configurable: true, value: vi.fn() },
    close: { configurable: true, value: vi.fn() },
  });
  fireEvent.click(screen.getByText("Add to bag"));
  await waitFor(() => expect(document.querySelector(".dx-line")).toBeTruthy());
  expect(vi.mocked(openCollection)).toHaveBeenCalledTimes(1);
  fireEvent(window, new Event("pagehide"));
  await screen.findByText("Entrar");
  expect(document.querySelector(".dx")).toBeNull();
  Reflect.deleteProperty(proto, "showModal");
  Reflect.deleteProperty(proto, "close");
});
