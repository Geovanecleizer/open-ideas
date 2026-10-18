import type { ReactNode } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CommunityGallery } from "../components/street-lookbook";
import { approvedCommunityPosts, communityPreview, type CommunityPost } from "../data/community";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: ReactNode; to: string }) => <a href={to}>{children}</a>,
}));

const demoRealPost: CommunityPost = {
  id: "post-a",
  image: "/media/approved-a.webp",
  alt: "Cliente autorizado com camiseta DRAUX",
  handle: "pessoa.autorizada",
  publishedAt: "2026-10-10T12:00:00-03:00",
  postUrl: "https://www.instagram.com/p/EXEMPLO/",
  caption: "Camiseta preta na rua",
  permissionConfirmed: true,
  wearingDrauxConfirmed: true,
  approved: true,
};

afterEach(cleanup);

describe("DRAUX Na Rua", () => {
  it("shows exactly four clearly labeled examples while no customer posts are approved", () => {
    const { container } = render(<CommunityGallery mode="home" />);
    expect(communityPreview).toHaveLength(4);
    expect(container.querySelectorAll(".community-feed-card")).toHaveLength(4);
    expect(screen.getAllByText("EXEMPLO VISUAL")).toHaveLength(4);
    expect(screen.getAllByText("@seu_perfil")).toHaveLength(4);
    expect(screen.getByText(/não são publicações de clientes usando DRAUX/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver a comunidade/ })).toHaveAttribute("href", "/na-rua");
    expect(container.querySelectorAll(".community-feed-photo a")).toHaveLength(0);
  });

  it("publishes only posts with explicit authorization, confirmed garment and approval", () => {
    const noPermission = { ...demoRealPost, id: "no-consent", permissionConfirmed: false };
    const noGarment = { ...demoRealPost, id: "other-brand", wearingDrauxConfirmed: false };
    const notApproved = { ...demoRealPost, id: "pending", approved: false };
    const approved = approvedCommunityPosts([noPermission, noGarment, notApproved, demoRealPost]);
    expect(approved.map((post) => post.id)).toEqual(["post-a"]);
  });

  it("sorts newer approved posts first and shows real @ instead of mock users", () => {
    const newer = {
      ...demoRealPost,
      id: "post-b",
      handle: "pessoa.mais.recente",
      publishedAt: "2026-10-11T12:00:00-03:00",
    };
    const { container } = render(<CommunityGallery mode="page" posts={[demoRealPost, newer]} />);
    expect(container.querySelectorAll(".community-feed-card")).toHaveLength(2);
    expect(screen.queryAllByText("EXEMPLO VISUAL")).toHaveLength(0);
    expect(screen.queryByText("@seu_perfil")).not.toBeInTheDocument();
    expect(screen.getByText("@pessoa.autorizada")).toBeInTheDocument();
    expect(container.querySelector(".community-feed-profile")?.textContent).toBe("@pessoa.mais.recente");
    expect(screen.getByRole("link", { name: /Abrir publicação de @pessoa.autorizada/ })).toHaveAttribute(
      "href",
      demoRealPost.postUrl,
    );
  });
});
