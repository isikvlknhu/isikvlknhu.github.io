```{=html}
<div class="list home-blog-grid">
<% items.forEach((item, index) => {
  const featured = index === 0;
  const image = item["homepage-image"];
  const announcements = templateParams?.announcements;
  const title = announcements ? (item["title-en"] || item.title) : item["homepage-title"] || item.title;
  const description = announcements ? (item["description-en"] || item.description) : item["homepage-description"] || item.description;
  const categories = item.categories || [];
  const category = announcements ? "Announcement" : categories[0] === "Blog" ? categories.slice(0, 2).join(" · ") : categories[0];
  const titleId = `home-blog-post-${index + 1}`;
  const heading = templateParams?.archive ? "h2" : "h3";
%>
<article class="home-blog-post<%= featured ? ' home-blog-featured' : '' %>" data-index="<%= index %>" data-categories="<%= utils.b64encode(categories.join(',')) %>">
  <a class="home-blog-link" href="<%= item.path %>" aria-labelledby="<%= titleId %>">
    <% if (featured && image) { %>
    <img class="home-blog-image" src="<%= image %>" alt="<%= item['homepage-image-alt'] || '' %>" loading="lazy" decoding="async">
    <% } %>
    <div class="home-blog-content" lang="<%= announcements ? 'en' : item.lang || 'tr' %>">
      <% if (category || item.date) { %>
      <div class="home-blog-meta">
        <% if (category) { %><span class="home-blog-topic listing-categories"><%= category %></span><% } %>
        <% if (item.date) { %><span class="listing-date"><%= item.date %></span><% } %>
      </div>
      <% } %>
      <<%- heading %> id="<%= titleId %>" class="home-blog-title no-anchor listing-title"><%= title %></<%- heading %>>
      <% if (description) { %>
      <p class="listing-description"><%= description %></p>
      <% } %>
      <span class="home-blog-arrow" aria-hidden="true">↗</span>
    </div>
  </a>
</article>
<% }); %>
</div>
```
