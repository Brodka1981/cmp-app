export class ScrollHelper {
  static scrollToNode(
    htmlNodes: HTMLElement,
    behavior?: ScrollBehavior,
    block?: ScrollLogicalPosition
  ) {
    const node =
      htmlNodes.getBoundingClientRect().height === 0
        ? (htmlNodes.parentNode as HTMLElement)
        : htmlNodes;

    let scrollBlock =
      node.getBoundingClientRect().height > window.innerHeight
        ? 'start'
        : 'center';

    node.scrollIntoView({
      behavior: behavior ?? 'smooth',
      block: block ?? (scrollBlock as ScrollLogicalPosition)
    });
    return node;
  }
}
