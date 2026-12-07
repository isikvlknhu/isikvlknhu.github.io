```{=html}
<div class="list themes">
<% items.forEach((item) => {
  const lang = item.lang || 'tr';
  const badge = lang.split('-')[0].toUpperCase();
%>
  <article>
    <p class="post-meta"><time><%= item.date %></time><span lang="<%= lang %>"<% if (badge === 'TR') { %> aria-label="Turkish"<% } %>><%= badge %></span></p>
    <h3 class="no-anchor listing-title" lang="<%= lang %>"><a href="<%= item.path %>"><%= item["homepage-title"] || item.title %></a></h3>
  </article>
<% }); %>
</div>
```
