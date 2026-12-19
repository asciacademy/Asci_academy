import UnstopFooter from "@/components/unstop-landing/UnstopFooter"

export function Footer({ showCTA = false }: { showCTA?: boolean }) {
  void showCTA
  return <UnstopFooter />
}
